import { Button, FileInput, Flex, Modal, PasswordInput, Stack, Text, Textarea, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { UserApi } from '../api/UserApi'

export default function AuthModal({ opened, close, toggle }) {
    const { user, setUser, token, setToken } = useAuth()
    const [choiceModal, setChoiceModal] = useState(1)
    const [isLoading,setIsLoading]=useState(false)
    //Form de login
    const form = useForm({
        initialValues: {
            email: '',
            password: ''
        },
        validate: {
            email: (value) => null,
            password: (value) => value.length < 8 ? '8 caractères minimum' : null
        }
    })
    //Form de register

    const formRegister = useForm({
        initialValues: {
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
            image: '',
        },
        validate: {
            name: (value) => value.length < 3 ? 'Nom trop cours veuillez entrer au moins 3 caractères!' : null,
            email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : 'Email invalide',
            password: (value) => value.length < 8 ? 'Minimum 8 caractères' : null,
            password_confirmation: (value, values) => value !== values.password ? 'Les mots de passe ne correspondent pas' : null,
            image: (value) => {
                if (!value) return 'Image requise';
                const allowed = ['image/png', 'image/jpeg', 'image/jpg'];
                return allowed.includes(value.type) ? null : 'Seuls PNG, JPG et JPEG sont acceptés';
            },
        }
    })

    const handleChoiceLogin = () => {
        setChoiceModal(1)
    }
    const handleChoiceRegister = () => {
        setChoiceModal(2)
    }
    const handleSubmit = (value) => {
        setIsLoading(true)
        UserApi.login(value).then((res) => {
            setToken(res.data.data.token)
           setUser(res.data.data.user)
        }).catch((error) => {
            console.log(error.response)
        }).finally(()=>{
            setIsLoading(false)
        })
        form.reset()
        toggle()
    }
    const handleSubmitRegister = (value) => {
        setIsLoading(true)
        const myFormData=new FormData()
        myFormData.append('name',value.name)
        myFormData.append('email',value.email)
        myFormData.append('password',value.password)
        myFormData.append('password_confirmation',value.password_confirmation)
        myFormData.append('image',value.image)
        UserApi.register(myFormData).then((response)=>{
            setUser(response.data.data.user)
            setToken(response.data.data.token)
            console.log(response)
        }).catch((error)=>{
            console.log(error.response)
        }).finally(()=>{
            setIsLoading(false)
            formRegister.reset()
            close()
        })
    }

    return (
        <div>
            <Modal
                title="Authentification"
                centered
                w={1000}
                opened={opened}
                onClose={close}
                size={1000}
            >
                {
                    choiceModal == 1 ?
                        (
                            <form onSubmit={form.onSubmit(handleSubmit)}>
                                <Stack>
                                    <TextInput
                                        label="Email"
                                        required
                                        placeholder='Ex:toto@gmail.com'
                                        size='lg'
                                        {...form.getInputProps('email')}
                                    />
                                    <PasswordInput
                                        label="Mot de passe"
                                        placeholder='votre mot de passe'
                                        size='lg'
                                        required
                                        {...form.getInputProps('password')}
                                    />
                                </Stack>
                                <Flex justify={'space-between'}>
                                    <Flex align={'center'}>
                                        <Text>N'avez-vous pas de compte ? </Text>
                                        <Button onClick={handleChoiceRegister} variant='transparent'>Créer</Button>
                                    </Flex>
                                    <Flex m={'md'} justify={'end'}>
                                        <Button onClick={close} variant='transparent'>Annuler</Button>
                                        <Button loading={isLoading} type='submit' variant='transparent'>Ok</Button>
                                    </Flex>
                                </Flex>

                            </form>

                        ) :
                        (
                            <form onSubmit={formRegister.onSubmit(handleSubmitRegister)}>
                                <Stack>
                                    <TextInput
                                        label="Name"
                                        required
                                        size='lg'
                                        {...formRegister.getInputProps('name')}
                                    />
                                    <TextInput
                                        label="Email"
                                        required
                                        placeholder='Ex:toto@gmail.com'
                                        size='lg'
                                        {...formRegister.getInputProps('email')}
                                    />
                                    <PasswordInput
                                        label="Mot de passe"
                                        placeholder='votre mot de passe'
                                        size='lg'
                                        required
                                        {...formRegister.getInputProps('password')}
                                    />
                                    <PasswordInput
                                        label="confirmer le mot de passe"
                                        placeholder='confirmer le mot de passe'
                                        size='lg'
                                        required
                                        {...formRegister.getInputProps('password_confirmation')}
                                    />
                                    
                                    <FileInput
                                        label="Image"
                                        required
                                        accept="image/jpg,image/jpeg,image/png"
                                        {...formRegister.getInputProps('image')}
                                        size='lg'
                                    />
                                </Stack>
                                <Flex justify='space-between'>

                                    <Flex align={'center'}>
                                        <Text>Avez-vous déjà un compte ?</Text>
                                        <Button onClick={handleChoiceLogin} variant='transparent'>Se connecter</Button>
                                    </Flex>
                                    <Flex m={'md'} justify={'end'}>
                                        <Button onClick={close} variant='transparent'>Annuler</Button>
                                        <Button loading={isLoading} type='submit' variant='transparent'>Ok</Button>
                                    </Flex>
                                </Flex>
                            </form>
                        )

                }

            </Modal>
        </div>
    )
}
