import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: "gmail", // Change if using another provider
    auth: {
        user: "jvitorcavalcante18@gmail.com",
        pass: "kayr ytol glgn sqrc",
    },
});

app.post("/send-email", async (req, res) => {
    const { subject, text, from } = req.body;

    try {
        await transporter.sendMail({
            from,
            to: "jvitorcavalcante18@gmail.com",
            subject,
            text,
        });
        res.status(200).json({ message: "Email sent successfully!" });
    } catch (error) {
        console.error("Error sending email:", error)
        res.status(500).json({ message: "Error sending email", error });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));