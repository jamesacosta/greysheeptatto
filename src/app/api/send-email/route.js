import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { name, phone } = await req.json();

    if (!name || !phone) {
      return new Response(JSON.stringify({ error: 'Nombre y teléfono son requeridos' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'greysheeptatto@gmail.com',
        pass: 'gsse dgwk sxsv twqk', // App Password provided by the user
      },
    });

    const mailOptions = {
      from: 'greysheeptatto@gmail.com',
      to: 'greysheeptatto@gmail.com',
      subject: `Nueva Cotización - Grey Sheep Tatts de ${name}`,
      text: `Hola Diego, tienes una nueva solicitud de cotización.\n\nNombre del Cliente: ${name}\nNúmero de Contacto: ${phone}\n\nPor favor, contacta a este cliente lo más pronto posible.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            <h2 style="color: #333333; text-align: center;">Nueva Solicitud de Cotización</h2>
            <p style="font-size: 16px; color: #555555;">Hola Diego,</p>
            <p style="font-size: 16px; color: #555555;">Tienes un nuevo cliente interesado en un tatuaje. Aquí están sus datos:</p>
            <ul style="list-style-type: none; padding: 0;">
              <li style="font-size: 16px; padding: 10px 0; border-bottom: 1px solid #eeeeee;"><strong>Nombre:</strong> ${name}</li>
              <li style="font-size: 16px; padding: 10px 0;"><strong>Teléfono / Celular:</strong> ${phone}</li>
            </ul>
            <p style="font-size: 16px; color: #555555;">Recuerda contactarlo pronto.</p>
            <p style="font-size: 14px; color: #999999; text-align: center; margin-top: 20px;">Este es un mensaje automático generado desde tu página web Grey Sheep Tatts.</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: 'Correo enviado' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error al enviar correo:', error);
    return new Response(JSON.stringify({ error: 'Fallo al enviar correo', details: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
