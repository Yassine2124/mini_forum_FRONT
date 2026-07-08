import { Avatar, Card, Flex, Stack, Text, Title } from '@mantine/core'
import React from 'react'
import { useMediaQuery } from '@mantine/hooks'

export default function Response({response}) {
    const responseContent = response?.content || response?.description || response?.body || response?.title || ''
    const mobile = useMediaQuery('(max-width:768px)')
    const containerStyle = mobile ? { maxWidth: '700px', width: '100%', margin:'0 auto', padding: '0 12px' } : { maxWidth: '700px', width: '100%' }

    return (
        <div style={containerStyle}>
            <Card
                style={{ background: 'blue', wordBreak: 'break-word', width: '100%' }}
                c={'white'}
                withBorder
                shadow='lg'
            >
                <Stack>
                    <Flex>
                        <Avatar src={response?.user?.image} color='blue' size={50} mx={'md'} />
                        <Stack gap={0}>
                            <Text fw={'bold'}>{response?.user?.name}</Text>
                            <Text size='sm' c={'dimmed'}>{response?.user?.pseudo}</Text>
                        </Stack>
                    </Flex>
                    <Text style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'left' }}>
                        {responseContent}
                    </Text>
                </Stack>
            </Card>
        </div>
    )
}
