import { Worker } from "bullmq";

new Worker("emailQueue", async (job) => {
  console.log("Sending email to:", job.data.email);
});
