import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const { height } = Dimensions.get('window');

const SignUpScreen = ({ navigation }: any) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        {/* Top Orange Background */}
        <View className="bg-orange-400 w-full" style={{ height: height / 2 }}>
          <View className="flex-col items-center justify-center mt-16">
            <MaterialCommunityIcons name="car" size={50} color="#fff" />
            <Text className="text-white text-3xl font-extrabold mt-4">Sign Up</Text>
            <Text className="text-white text-sm mt-2">
              Already have an account?{' '}
              <Text className="underline" onPress={() => navigation.navigate('SignIn')}>
                Log In
              </Text>
            </Text>
          </View>
        </View>

        {/* Card */}
        <View className="flex-1 px-6 -mt-12">
          <View className="bg-white rounded-3xl shadow-lg p-6">
            {/* Name Fields */}
            <View className="flex-row space-x-2 mb-4">
              <TextInput
                className="flex-1 border border-gray-300 rounded-lg p-3"
                placeholder="First Name"
                value={firstName}
                onChangeText={setFirstName}
              />
              <TextInput
                className="flex-1 border border-gray-300 rounded-lg p-3"
                placeholder="Last Name"
                value={lastName}
                onChangeText={setLastName}
              />
            </View>

            {/* Email */}
            <TextInput
              className="border border-gray-300 rounded-lg p-3 mb-4"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            {/* DOB */}
            <TouchableOpacity
              className="border border-gray-300 rounded-lg p-3 mb-4 flex-row justify-between items-center"
              onPress={() => setShowDatePicker(true)}
            >
              <Text>{dob ? dob.toLocaleDateString() : 'Select Date of Birth'}</Text>
              <MaterialCommunityIcons name="calendar" size={24} color="#555" />
            </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={dob || new Date(2000, 0, 1)}
                  mode="date"
                  display="default"
                  maximumDate={new Date()}
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) setDob(selectedDate);
                  }}
                />
              )}


            {/* Phone */}
            <View className="flex-row items-center border border-gray-300 rounded-lg p-3 mb-4">
              <Text className="mr-2">🇮🇳 +91</Text>
              <TextInput
                className="flex-1"
                placeholder="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>

            {/* Password */}
            <View className="flex-row items-center border border-gray-300 rounded-lg p-3 mb-4">
              <TextInput
                className="flex-1"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={hidePassword}
              />
              <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
                <MaterialCommunityIcons
                  name={hidePassword ? 'eye-off' : 'eye'}
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity className="bg-black rounded-lg py-4 items-center mb-4">
              <Text className="text-white text-lg font-semibold">Sign Up</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center mb-4">
              <View className="flex-1 border-t border-gray-300" />
              <Text className="text-gray-400 mx-2 text-center">Or</Text>
              <View className="flex-1 border-t border-gray-300" />
            </View>

            {/* Google Sign-Up */}
            <TouchableOpacity className="flex-row items-center justify-center bg-gray-100 rounded-lg py-3">
              <Text className="ml-2 text-base text-gray-700 font-semibold">
                Sign up with Google
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;
