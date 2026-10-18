const BASE_URL = 'http://localhost:5000' // sua API Python

export async function getPontos() {
  const res = await fetch('${BASE_URL}/pontos')
  return res.json()
}

export async function getPontoById(id) {
  const res = await fetch('${BASE_URL}/pontos/${id}')
  return res.json()
}

export async function getPrecoData(id, data) {
  const res = await fetch('${BASE_URL}/pontos/${id}/preco?data=${data}')
  return res.json()
}