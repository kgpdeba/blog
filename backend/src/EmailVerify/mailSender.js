import nodemailer from "nodemailer";
import hbs from 'nodemailer-express-handlebars'

export const mailSender = async (email,token) => {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
         user: process.env.mailUser,
        pass: process.env.mailPass,
      },
    });

    transporter.use('compile', hbs({
      viewEngine: {
          extname: '.hbs',
          layoutsDir: './src/template',
          defaultLayout: false,
          partialsDir: './src/template',
      },
      viewPath: './src/template',
      extName: '.hbs'
  }));

  
    const mailConfiguration = {
      from: process.env.mailUser,
      to: email,
      subject: 'Email Verification',
      template: 'email',
      context: {
        token : `${token}`,
        port : `${process.env.FRONTEND_PORT}`
      }
    };

  
    transporter.sendMail(mailConfiguration, (error) => {
      if (error) 
      {
         throw new Error(error.message);
      }
      else {
        console.log("Email sent successfully");
      }
    });
  };