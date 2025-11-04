require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const nodemailer = require('nodemailer');

// Adicione estas linhas:
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '***' : 'NOT SET');

// Configuração do transporter (Gmail)
const transport = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'seu-email@gmail.com',
      to,
      subject,
      html
    };
    const info = await transport.sendMail(mailOptions);
    console.log('Email enviado:', info.messageId);
    return true;
  } catch (error) {
    console.error('[ERRO AO ENVIAR EMAIL]');
    console.error('Destinatário:', to);
    console.error('Assunto:', subject);
    console.error('Mensagem de erro:', error && error.message ? error.message : error);
    if (error && error.response) {
      console.error('Resposta do servidor SMTP:', error.response);
    }
    return error && error.message ? error.message : false;
  }
};

const enviarEmailNovaSenha = async (email, novaSenha, tipo, nome) => {
  const html = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nova Senha - Sistema PDC</title>
    </head>
    <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #f8f9fa; padding: 30px; border-radius: 10px; border: 1px solid #e9ecef;">
        <h2 style="color: #333; margin: 0 0 20px 0; font-size: 24px; text-align: center;">Nova Senha Gerada</h2>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 15px 0;">
          Olá <strong>${nome || 'Usuário'}</strong>,
        </p>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 15px 0;">
          Sua senha foi redefinida com sucesso no sistema PDC.
        </p>
        
        <div style="background-color: #e3f2fd; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; border: 2px solid #2196f3;">
          <p style="color: #333; font-size: 18px; font-weight: bold; margin: 0 0 10px 0;">
            Sua nova senha é:
          </p>
          <p style="color: #1976d2; font-size: 24px; font-weight: bold; margin: 0; font-family: 'Courier New', monospace; letter-spacing: 2px;">
            ${novaSenha}
          </p>
        </div>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 25px 0;">
          Use esta senha para fazer login no sistema. Recomendamos que você armazene esta senha após o primeiro acesso.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="http://localhost:4200/login" 
             style="background-color: #28a745; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            Fazer Login
          </a>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e9ecef; margin: 25px 0;">
        
        <p style="color: #999; font-size: 14px; line-height: 1.6; margin: 0; text-align: center;">
          Se você não solicitou esta redefinição, entre em contato conosco imediatamente.
        </p>
      </div>
    </body>
    </html>
  `;
  return await sendEmail(email, 'Nova Senha - Sistema PDC', html);
};

module.exports = {
  enviarEmailNovaSenha
}; 