import { View, Text , Image} from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'
const profile = () => {
  return (
    <View className='bg-primary flex-1 items-center justify-center'>
      <Text className='text-white text-lg text-bold mb-5'>Coming soon!</Text>
      <Image
      className='h-25 w-auto size-9 '
        source = {icons.person}
      />
    </View>
  )
}

export default profile