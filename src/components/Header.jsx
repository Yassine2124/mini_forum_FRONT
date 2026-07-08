import { Avatar, Button, Card, Drawer, Flex, Stack, Text, Title } from '@mantine/core'
import { useDisclosure, useMediaQuery } from '@mantine/hooks'
import { IconEdit, IconFile, IconLogout, IconLogout2, IconMenu2, IconPlus, IconQuestionMark } from '@tabler/icons-react'
import React from 'react'
import { useAuth } from '../context/AuthContext'
import AuthModal from './AuthModal'
import { UserApi } from '../api/UserApi'
import { NavLink } from 'react-router-dom'
import AddQuestionModal from './AddQuestionModal'

export default function Header({ user, setUser, token, setToken }) {
    const mobile = useMediaQuery('(max-width:768px)')
    const [opened, { open, close }] = useDisclosure(false)
    const [openAuthModal, setOpenAuthModal] = useDisclosure(false)
    const [openAddQuestionModal, setOpenAddQuestionModal] = useDisclosure(false)
    const logout = () => {
        UserApi.logout().then((response) => {
            setUser({})
            setToken(null)
        }).catch((error) => {
            console.log(error.message)
        })
    }
    const handleAddQuestionFromMenu = () => {
        close()
        setOpenAddQuestionModal.open()
    }
    return (
        <>
            <Card withBorder shadow="lg">
                <Flex gap={0} justify={'space-between'}>
                    <Title order={mobile ? 2 : 1} mx={'md'}>Forum</Title>
                    {
                        mobile ? (
                            <Button variant='transparent'><IconMenu2 onClick={open} /></Button>
                        ) : (
                            token ?
                                (
                                    <Flex gap={0} align={'center'}>
                                        <Avatar src={user?.image} color='blue' size={50} mx={'md'} />
                                        <Stack gap={0}>
                                            <Text fw={'bold'}>{user?.name}</Text>
                                            <Text size='sm' c={'dimmed'}>@yass2124</Text>
                                        </Stack>
                                        <Flex mx={'md'}>
                                            <Button onClick={logout} size='compact-xs' variant='transparent'><IconLogout2 color='red' /></Button>
                                        </Flex>
                                    </Flex>
                                ) :
                                (
                                    <>
                                        <Button onClick={setOpenAuthModal.open} color='red' variant='filled'>Connexion</Button>
                                    </>

                                )


                        )
                    }


                </Flex>
            </Card>
            <Drawer
                title="Profile"
                opened={opened}
                onClose={close}
                size={'xs'}

            >
                <Stack justify='start'>
                    <Flex>
                        <Avatar src={user?.image} color='blue' size={50} mx={'md'} />
                        <Stack gap={0}>
                            <Text fw={'bold'}>{user?.name}</Text>
                            <Text size='sm' c={'dimmed'}>{user?.pseudo}</Text>
                        </Stack>
                    </Flex>
                </Stack>
                <br /><br />
                <Stack gap={'lg'} justify='start' align='start'>
                    <Button onClick={handleAddQuestionFromMenu} leftSection={<IconPlus size={16} />}>Poser une question</Button>
                    <Flex gap={'sm'} align={'center'} justify={'start'}>
                        <IconQuestionMark size={20} />
                        <NavLink onClick={close} style={{ textDecoration: 'none', color: 'black', fontSize: '15px', fontWeight: 'revert' }} to="/home" color='black' size='compact-lg' variant='transparent'>Toutes les questions</NavLink>
                    </Flex>
                    <Flex gap={'sm'} align={'center'} justify={'start'}>
                        <IconFile size={20} />
                        <NavLink onClick={close} style={{ textDecoration: 'none', color: 'black', fontSize: '15px', fontWeight: 'revert' }} to="/question" color='black' size='compact-lg' variant='transparent'>Mes questions</NavLink>
                    </Flex>
                    <Flex gap={'sm'} align={'center'} justify={'start'}>
                        <IconEdit size={20} />
                        <NavLink onClick={close} style={{ textDecoration: 'none', color: 'black', fontSize: '15px', fontWeight: 'revert' }} to="/response" color='black' size='compact-lg' variant='transparent'>Mes reponses</NavLink>
                    </Flex>
                </Stack>
                <Stack justify='start' align='start' mt={70}>
                    {
                        token ? (
                            <Button onClick={logout} leftSection={<IconLogout />} size='compact-lg' variant='transparent' c={'red'}>Deconnexion</Button>
                        ) : (
                            <>
                                <Button size='compact-lg' variant='transparent' c={'white'} onClick={setOpenAuthModal.open} color='green' variant='filled'>Connexion</Button>
                            </>
                        )
                    }
                </Stack>
            </Drawer>
            <AuthModal opened={openAuthModal} toggle={setOpenAuthModal.toggle} close={setOpenAuthModal.close} />
            <AddQuestionModal opened={openAddQuestionModal} close={setOpenAddQuestionModal.close} />
        </>
    )
}
