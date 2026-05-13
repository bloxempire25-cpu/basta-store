import { NextResponse } from "next/server"
import client from "../../lib/mercadopago"
import { Payment } from "mercadopago"

export async function POST() {
  try {
    const payment = new Payment(client)

    const response = await payment.create({
      body: {
        transaction_amount: 20,
        description: "Conta Premium Blox Fruits",
        payment_method_id: "pix",

        payer: {
          email: "teste@teste.com",
        },
      },
    })

    console.log(response)

    const qr =
      response.point_of_interaction?.transaction_data?.qr_code || ""

    const qr64 =
      response.point_of_interaction?.transaction_data?.qr_code_base64 || ""

    return NextResponse.json({
      qr_code: qr,
      qr_code_base64: qr64,
    })
  } catch (error) {
    console.log("ERRO PIX:", error)

    return NextResponse.json(
      {
        error: "Erro ao criar pagamento",
      },
      {
        status: 500,
      }
    )
  }
}