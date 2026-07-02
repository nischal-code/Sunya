import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

const transpoter = nodemailer.createTransport({
    secure: true,
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    }
})

export function sendMail(to,sub,name){
    let message = `<h1>${sub}</h1>
    <p>Hi ${name}!.</p>
    <p style="margin-top:20px;>Thank you for reaching out to us through our website.</p>
    <p style="margin-top:20px;>We have received your message and appreciate you getting in touch. We'll review your inquiry and get back to you as soon as possible.</p>
    <p style="margin-top:20px;>If your request is urgent, please feel free to reply to this email with any additional details.</p>
    <p style="margin-top:20px;>Thank you, and we look forward to assisting you.</p>
    <p style="margin-top:20px;>Best Regards</p>
    <p style="margin-top:5px;>Nischal Ruchal</p>
    <p style="margin-top:5px;">Sunya Creatives</p>
    `
    transpoter.sendMail({
        to:to,
        subject:sub,
        html:message,
        attachments:[
            
        ]
    })
    console.log("Mail sent successfully")
}