import { Flex, Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons';
import React from 'react'

export default function Loading() {
  return (
    <Flex align="center" gap="middle">
      <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
    </Flex>
  )
}
