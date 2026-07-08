import React, { useEffect, useState } from 'react'
import { UserApi } from '../api/UserApi'
import { useAuth } from '../context/AuthContext'
import { useResponse } from '../context/ResponseContext'
import { Loader, Stack, Text } from '@mantine/core'
import Response from '../components/Response'

export default function MyResponseList() {
  const [responses, setResponses] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const { token } = useAuth()
  const { responseCounter } = useResponse()

  useEffect(() => {
    getMyResponses()
  }, [token, responseCounter])
  const getMyResponses = () => {
    setIsLoading(true)
    UserApi.getMyResponses().then((response) => {
      const payload = response.data?.data
      const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : []
      setResponses(list)
      setIsLoading(false)
    }).catch((error) => {
      console.log(error.response);
      setIsLoading(false)
    })
  }

  return (
    <>
      <div style={{ height: '100%', width: '100%', maxWidth: '100%', padding: '0 12px', boxSizing: 'border-box' }}>
        <Stack my={'md'} align='center' spacing='md'>
          {
            isLoading ? (
             < Loader style={{ position: 'absolute', top: '15%', left: '50%' }} />
            ) :

            responses.length > 0 ? (
              responses.map((response, index) => (
                <Response key={response?.id ?? index} response={response} />
              ))

            ) :
              (
                <Text c={'red'}> Aucune reponse disponible</Text>
              )

          }
        </Stack>
      </div>
    </>
  )
}
