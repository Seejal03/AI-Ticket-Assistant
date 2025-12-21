import { inngest } from "../client";
import User from "../../models/user.js";
import { NonRetriableError } from "inngest";
import { sendMail } from "../utils/mailer"; 

export const onUserSignup = inngest.createFunction(
    { id: "on-user-signup", retries: 2 },
    { event: "user/signup" },
    async ({ event, step }) => {
        try {
            const { email } = event.data;

            
            const user = await step.run("get-user-email", async () => {
                const userObject = await User.findOne({ email }).lean(); 
                
                if (!userObject) {
                    throw new NonRetriableError("User no longer exists in our database");
                }
                return userObject; 
            });

            
            await step.run("send-welcome-mail", async () => {
                const subject = `Welcome to app`;
                const message = 'Hi,\n\n Thanks for signing up. We are glad to have you!!';
                
                await sendMail(user.email, subject, message);
            });

            return { success: true };

        } catch (error) {
            // This block handles both the NonRetriableError and any system errors
            console.error("Error running step:", error.message);
            
            return { success: false, error: error.message };
        }
    }
);