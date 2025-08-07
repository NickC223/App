import { Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { useState } from 'react';
import axios from 'axios';

interface LoginResponse {
  success: boolean;
  message?: string;
  user?: {
    nombre: string;
    // agrega otros campos del usuario si es necesario
  };
}

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


    const handleLogin = async () => {
        try {
            const response = await axios.post<LoginResponse>('http://192.168.1.124:3000/login', {
                email,
                password
            });
            if (response.data.success && response.data.user){
                navigation.navigate('Home', { nombre: response.data.user.nombre});
            } else {
                Alert.alert('Error', response.data.message || 'Credenciales incorrectas');
            }
        } catch (error) {
            Alert.alert('Error', 'Ha ocurrido un error en la conexión');
        }
    };

  /*const handleLogin = () => {
    if (email === '' || password === '') {
      Alert.alert('Error', 'Por favor, completa todos los campos.');
    } else {
      Alert.alert('Éxito', 'Inicio de sesión exitoso.');
      navigation.navigate('Home');
    }
  };
*/
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        placeholder="Correo Electrónico"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#007bff',
    borderRadius: 5,
    paddingVertical: 12,
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
