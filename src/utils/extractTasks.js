import { summarizeAndExtractTasks } from '@/lib/openai';
import Task from '@/models/Task';
import Email from '@/models/Email';

export const processEmailsWithAI = async (userId, emails) => {
  const results = [];

  for (const email of emails) {
    if (email.processed) continue;

    const emailContent = `Subject: ${email.subject}\nFrom: ${email.from}\nBody: ${email.body}`;
    const aiOutput = await summarizeAndExtractTasks(emailContent);

    // Update Email with summary and mark as processed
    await Email.findByIdAndUpdate(email._id, {
      summary: aiOutput.summary,
      processed: true,
      importance: aiOutput.tasks.length > 0 ? 1 : 0, // Basic importance logic
    });

    // Create Tasks
    if (aiOutput.tasks && aiOutput.tasks.length > 0) {
      const tasksToCreate = aiOutput.tasks.map(task => ({
        userId,
        emailId: email._id,
        title: task.title,
        description: task.description,
        deadline: task.deadline ? new Date(task.deadline) : null,
        priority: task.priority || 'medium',
        confidence: task.confidence || 0.5,
        sourceEmail: email.subject,
        status: 'pending',
      }));

      await Task.insertMany(tasksToCreate);
    }

    results.push({ emailId: email._id, summary: aiOutput.summary, taskCount: aiOutput.tasks.length });
  }

  return results;
};
