import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

type Usuario = {
  id: number;
  nombre: string;
  email: string;
};

export default function UsuariosScreen({ navigation }: any) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

  useEffect(() => {
    axios.get<Usuario[]>('http://192.168.1.124:3000/ususarios')
        .then(res => setUsuarios(res.data))
        .catch(() => setUsuarios([]));
  })

  const agregarUsuario = () => {
    if (!nombre || !email) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    if (editandoId !== null) {
      setUsuarios(usuarios.map(u => u.id === editandoId ? { ...u, nombre, email } : u));
      setEditandoId(null);
    } else {
      setUsuarios([...usuarios, { id: Date.now(), nombre, email }]);
    }
    setNombre('');
    setEmail('');
  };

  const editarUsuario = (usuario: Usuario) => {
    setNombre(usuario.nombre);
    setEmail(usuario.email);
    setEditandoId(usuario.id);
  };

  const eliminarUsuario = (id: number) => {
    Alert.alert('Confirmar', '¿Eliminar usuario?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => setUsuarios(usuarios.filter(u => u.id !== id)) }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuarios</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TouchableOpacity style={styles.button} onPress={agregarUsuario}>
        <Text style={styles.buttonText}>{editandoId !== null ? 'Actualizar' : 'Agregar'}</Text>
      </TouchableOpacity>
      <FlatList
        data={usuarios}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.usuarioItem}>
            <View>
              <Text style={styles.usuarioNombre}>{item.nombre}</Text>
              <Text>{item.email}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => editarUsuario(item)}>
                <Text style={styles.edit}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => eliminarUsuario(item.id)}>
                <Text style={styles.delete}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 8 },
  button: { backgroundColor: '#007bff', borderRadius: 5, padding: 12, marginBottom: 16 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  usuarioItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  usuarioNombre: { fontWeight: 'bold', fontSize: 16 },
  actions: { flexDirection: 'row' },
  edit: { color: '#007bff', marginRight: 16 },
  delete: { color: '#dc3545' },
});