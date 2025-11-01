import { View, Text, TouchableOpacity } from 'react-native';

export default function TestComponent() {
  return (
    <View className="flex-1 items-center justify-center p-4 bg-white">
      <Text className="text-2xl font-bold text-blue-600 mb-4">
        NativeWind Test
      </Text>
      <TouchableOpacity 
        className="bg-blue-500 px-6 py-3 rounded-lg active:bg-blue-600"
        onPress={() => alert('Button pressed!')}
      >
        <Text className="text-white font-semibold">
          Press Me
        </Text>
      </TouchableOpacity>
    </View>
  );
}