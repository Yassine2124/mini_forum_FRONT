import { Avatar, Button, Card, Flex, Stack, Text, Textarea, Title } from '@mantine/core'
import { IconEdit } from '@tabler/icons-react'
import React, { useState } from 'react'
import { useMediaQuery } from '@mantine/hooks'
import Response from './Response'
import { useForm } from '@mantine/form'
import QuestionApi from '../api/QuestionApi'
import { notifications } from '@mantine/notifications'
import { useResponse } from '../context/ResponseContext'

export default function Question({ question }) {
    const [addResponse, setAddResponse] = useState(false)
    const [showResponse, setShowResponse] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const {refreshResponseAdd}=useResponse()
    const mobile = useMediaQuery('(max-width:768px)')
    const containerStyle = mobile ? { maxWidth: '700px', width: '100%', margin: '0 auto', padding: '0 12px', boxSizing: 'border-box' } : { maxWidth: '700px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }
    const responseForm = useForm({
        initialValues: {
            title: ''
        },
        validate: {
            title: (value) => value.trim().length < 5 ? "Minimum 5 caractères" : null
        }
    })
    const nombreResponse=question?.responses?.length ?? 0
    
    const handleSubmit = (value) => {
        setIsLoading(true)
        QuestionApi.addResponse(value, question?.id).then((response) => {
            notifications.show({
                title: "success",
                message: "Reponse ajouté avec succès",
                color: "green"
            })
            responseForm.reset()
            setAddResponse(!addResponse)
            refreshResponseAdd()
        }).catch((error) => {
            console.log(error.response.data.errors);
            notifications.show({
                title: "error",
                message: "Une erreur est survenue",
                color: "red"
            })
        }).finally(() => {
            setIsLoading(false)
        })
        console.log(value)
    }
    return (
        <>
            <div style={containerStyle}>
                <Card
                    style={{ width: '100%' }}
                    withBorder
                    shadow='lg'
                >
                    <Stack>

                        <Title order={2}> {question.title} </Title>
                        <Flex>
                            <Avatar src={question?.user?.image} color='blue' size={50} mx={'md'} />
                            <Stack gap={0}>
                                <Text fw={'bold'}>{question.user?.name || 'Utilisateur non spécifié'}</Text>
                                <Text size='sm' c={'dimmed'}>@{question.user?.pseudo || 'Pas de pseudo'}</Text>
                            </Stack>
                        </Flex>
                        <Text> {question.description}</Text>
                        <Flex gap={'md'}>
                            <Button  style={{fontSize:'12px'}} onClick={() => setAddResponse(!addResponse)} c={'blue'} leftSection={<IconEdit />} variant='transparent'>Repondre</Button>
                            <Button style={{fontSize:'12px'}} onClick={() => setShowResponse(!showResponse)} c={'blue'} variant='transparent'>{nombreResponse <=0 ? 'Aucune reponse' : nombreResponse==1 ? nombreResponse+' personne a repondu' : nombreResponse+ ' personnes ont repondu'}</Button>
                        </Flex>
                    </Stack>
                </Card>
                {
                    addResponse ? (
                        <div style={{ width: '100%', margin: '5px' }}>
                            <form onSubmit={responseForm.onSubmit(handleSubmit)} >
                                <Stack gap={'xs'} align='start'>
                                    <Textarea
                                        w={'85%'}
                                        {...responseForm.getInputProps('title')}

                                    ></Textarea>
                                    <Button loading={isLoading} type='submit' variant='outline'>Repondre</Button>
                                </Stack>
                            </form>
                        </div>
                    ) : null
                }
                {
                    showResponse ? (
                        <>
                            <Stack my={'md'} align='center'>
                                {
                                    question.responses.length >0 ? (
                                        question.responses.map((response) => (
                                        <Response key={response.id} response={response} />
                                    ))

                                    ):
                                    (
                                        <Text c={'red'}>Aucune reponse pour cette question</Text>
                                    )
                                    

                                }


                            </Stack>
                        </>
                    ) : null
                }
            </div>

        </>
    )
}
