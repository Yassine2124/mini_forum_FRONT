
import { Avatar, Flex, Title } from '@mantine/core'
import React from 'react'

export default function Header() {
  return (
    <Flex justify={'space-around'}>
        <Title order={2}>Forum</Title>
        <Avatar>YA</Avatar>
    </Flex>
  )
}
