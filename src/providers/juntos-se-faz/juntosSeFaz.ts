import axios from "axios"

const token = process.env.JUNTOS_SE_FAZ_TOKEN

if (!token || token === "seu_token_aqui") {
  throw new Error("Token do Juntos Se Faz não configurado")
}

export const juntosSeFazApi = axios.create({
  baseURL: "https://www.juntosefaz.com.br/gateway/api/v1",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  timeout: 10000, 
})

export async function getPix(externalId: string, reference: string) {
  const { data } = await juntosSeFazApi.get(`/pix/${externalId}`, {
    params: { reference },
  })

  return data
}