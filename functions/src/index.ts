import { onRequest } from 'firebase-functions/v2/https'

export const verifyWorldId = onRequest(async (request, response) => {
  const proof = request.body?.proof
  if (!proof) {
    response.status(400).json({ error: 'World ID proof is required' })
    return
  }

  // TODO: Call World ID verification endpoint and bind the result to the server-side action.
  response.status(501).json({ error: 'World ID provider verification is not configured' })
})

export const verifyCredential = onRequest(async (request, response) => {
  const credential = request.body?.credential
  if (!credential) {
    response.status(400).json({ error: 'Verifiable credential is required' })
    return
  }

  // TODO: Validate presentation through walt.id and derive only approved regional aggregates.
  response.status(501).json({ error: 'walt.id verification is not configured' })
})
