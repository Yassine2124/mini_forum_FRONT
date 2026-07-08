import { Loader, Stack, Text } from '@mantine/core'
import React, { useEffect, useState } from 'react'
import Question from '../components/Question'
import QuestionApi from '../api/QuestionApi'
import { notifications } from '@mantine/notifications'
import { useAuth } from '../context/AuthContext'
import { useQuestions } from '../context/QuestionContext'
import { useResponse } from '../context/ResponseContext'
import { UserApi } from '../api/UserApi'

export default function MyQuestionList() {
    const { token } = useAuth()
    const { refreshCounter } = useQuestions()
    const [questions, setQuestions] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const { responseCounter } = useResponse()
    useEffect(() => {
        getMyQuestions()
    }, [token, refreshCounter, responseCounter])
    const getMyQuestions = () => {
        setIsLoading(true)
        UserApi.getMyQuestions().then((response) => {
            setQuestions(response.data.data.data)
            console.log(response.data.data.data)

        }).catch((error) => {
            console.log(error.response);
            if (error.response.status == 401) {
                notifications.show({
                    title: "Erreur",
                    message: "Vous devez vous connecter ",
                    color: 'red',
                    c: "red"
                })
            }

        }).finally(() => {
            setIsLoading(false)
        })
    }


    return (

        <>
            {
                isLoading == true ? (
                    <Loader style={{ position: 'absolute', top: '15%', left: '50%', }} />
                ) :
                    questions.length > 0 ?
                        (
                            <Stack align="center" style={{ height: 'calc(100% - 10px) ', width: 'calc(100% - 35px)', overflow: 'auto' }}>
                                {
                                    questions.map((question) => (<Question question={question} key={question.id} />))
                                }
                            </Stack>
                        ) :
                        (
                            <Text style={{ textAlign: 'center' }} c={'red'}>Aucune question disponible</Text>
                        )
            }
        </>

    )
}
