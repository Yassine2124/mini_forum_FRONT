import { Button, Card, Flex, Stack } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconEdit, IconFile, IconPlus, IconQuestionMark } from '@tabler/icons-react'
import React from 'react'
import AuthModal from './AuthModal'
import AddQuestionModal from './AddQuestionModal'
import { NavLink } from 'react-router-dom'

export default function () {
    const [opened, { open, close, }] = useDisclosure(false)
    return (
        <>
            <div >
                <Card withBorder shadow='lg'>
                    <Stack gap={'lg'} justify='start' align='start'>
                        <Button onClick={open} leftSection={<IconPlus size={16} />}>Poser une question</Button>
                        <Flex gap={'sm'} align={'center'} justify={'start'}>
                            <IconQuestionMark size={20} />
                            <NavLink style={{ textDecoration: 'none', color: 'black', fontSize: '15px',fontWeight:'revert' }} to="/home" color='black' size='compact-lg' variant='transparent'>Toutes les questions</NavLink>
                        </Flex>
                        <Flex gap={'sm'} align={'center'} justify={'start'}>
                            <IconFile size={20} />
                            <NavLink style={{ textDecoration: 'none', color: 'black', fontSize: '15px',fontWeight:'revert' }} to="/question" color='black' size='compact-lg' variant='transparent'>Mes questions</NavLink>
                        </Flex>
                        <Flex gap={'sm'} align={'center'} justify={'start'}>
                            <IconEdit size={20} />
                            <NavLink style={{ textDecoration: 'none', color: 'black', fontSize: '15px',fontWeight:'revert' }} to="/response" color='black' size='compact-lg' variant='transparent'>Mes reponses</NavLink>
                        </Flex>
                    </Stack>
                </Card>
            </div>
            <AddQuestionModal opened={opened} open={open} close={close} />
        </>
    )
}
