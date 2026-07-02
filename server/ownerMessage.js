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

export function sendOwnerMessage(name,email,phone,services,msg){
    let message = `<h1>Hello sir!.</h1>
    <p style="margin-top:20px";>${name} is trying to contact you through the website. </p>
    <p style="margin-top:5px";>his email is ${email}.</p>
    <p style="margin-top:5px";>His phone number is ${phone}.</p>
    <p style="margin-top:5px";>He is interested in ${services.join(", ")}</p>
    <p style="margin-top:5px";>His messsage is ${msg}</p>
    `
    transpoter.sendMail({
        to:process.env.OWNER_EMAIL,
        subject:name + " is trying to contact you. ",
        html:message,
        attachments:[
            
        ]
    })
    console.log("Mail sent to owner successfully")
}