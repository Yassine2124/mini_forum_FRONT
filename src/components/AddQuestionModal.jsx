import { Button, Flex, Modal, Stack, Textarea, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import React, { useState } from 'react'
import QuestionApi from '../api/QuestionApi'
import { useQuestions } from '../context/QuestionContext'

export default function AddQuestionModal({ opened, close }) {
    const { triggerRefresh } = useQuestions()
    const [isLoading, setIsLoading] = useState(false)
    const form = useForm({
        initialValues: {
            title: '',
            description: ''
        },
        validate: {
            title: (value) => value.length < 5 ? 'Le titre doit contenir au moins 5 caractères' : null,
            description: (value) => value.length < 10 ? 'La description doit contenir au moins 10 caractères' : null
        }
    })
    const handleSubmit = (values) => {
        setIsLoading(true)
        QuestionApi.addQuestion(values).then((response)=>{
            triggerRefresh()
            form.reset()
            close()
        }).catch((error)=>{
            console.log(error.response)
        }).finally(()=>{
            setIsLoading(false)
        })
    }

    return (
        <div>
            <Modal
                title="Poser une question"
                centered
                w={1000}
                opened={opened}
                onClose={close}
                size={1000}
            >
                <form action="" onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="Titre"
                            required
                            placeholder='Entrer le title'
                            {...form.getInputProps('title')}
                            size='lg'
                        />
                        <Textarea
                            label="Description"
                            placeholder='Entrer la description'
                            {...form.getInputProps('description')}
                            rows={6}
                        />
                        <Flex m={'md'} justify={'end'}>
                            <Button onClick={close} variant='transparent'>Annuler</Button>
                            <Button loading={isLoading} type='submit' variant='transparent'>Ok</Button>
                        </Flex>

                    </Stack>
                </form>
            </Modal>
        </div>
    )
}

