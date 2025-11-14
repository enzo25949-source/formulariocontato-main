const express = require("express");
const router = express.Router();
const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
    service: "gmail",
    
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    TLS: {
        secure: false,
        ignoreTLS: true,
        rejecUnauthorized: false,
    }
});



const mailOptions = {
    from: "enzo25949@gmail.com",
    to: "enzinhoscostas@gmail.com",
    subject: "assunto",
    text: "mensagem em formato de texto",
    html: "<h1>mensagem em formato HTML</h1>"
}

transporter .sendMail(mailOptions, (error, info) => {
    if(error){
        console.log(error);
    } else{
        console.log(info);

        console.log("email enviado");
    }
})


router.get("/", (req, res)=>{
    res.render("pages/formulariocontato", {resultados:null,valores:{numero:""}});
});

module.exports = router;