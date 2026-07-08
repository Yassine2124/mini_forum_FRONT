import { Loader, Stack } from '@mantine/core'
import React, { useEffect, useState } from 'react'
import Question from '../components/Question'
import QuestionApi from '../api/QuestionApi'
import { notifications } from '@mantine/notifications'
import { useAuth } from '../context/AuthContext'
import { useQuestions } from '../context/QuestionContext'
import { useResponse } from '../context/ResponseContext'

export default function Home() {
    const { token } = useAuth()
    const { refreshCounter } = useQuestions()
    const [questions, setQuestions] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const {responseCounter}=useResponse()
    useEffect(() => {
        getAllQuestions()
    }, [token, refreshCounter,responseCounter])
    const getAllQuestions = () => {
        setIsLoading(true)
        QuestionApi.getAllQuestions().then((res) => {
            setQuestions(res.data.data.data)
        }).catch((error) => {

            const { response } = error
            console.log('error dans home:',response)
            if (response.status == 401) {
                notifications.show({
                    title: "Erreur",
                    message: "Vous devez vous connecter ",
                    color: 'red',
                    c:"red"
                })
            }

        }).finally(() => {
            setIsLoading(false)
        })
    }


    return (

        <>
            {
                isLoading==true ? (
                    <Loader style={{ position: 'absolute', top: '15%', left: '50%',  }} />
                ) :
                    (
                        <Stack align="center" style={{ height: 'calc(100% - 10px)', width: '100%', maxWidth: '100%', overflow: 'auto', padding: '0 12px', boxSizing: 'border-box' }}>
                            {
                                questions.map((question) => (<Question question={question} key={question.id} />))
                            }
                        </Stack>
                    )
            }
        </>

    )
}
