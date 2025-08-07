import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

type Producto = {
  id: number;
  nombre: string;
  precio: string;
};

export default function ProductosScreen({ navigation }: any) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

useEffect(() => {
    axios.get<Producto[]>('http://192.168.1.124:3000/api/productos')
    .then(res => setProductos(res.data))
    .catch(() => setProductos([]));
}, []);

  const agregarProducto = () => {
    if (!nombre || !precio) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    if (editandoId !== null) {
      setProductos(productos.map(p => p.id === editandoId ? { ...p, nombre, precio } : p));
      setEditandoId(null);
    } else {
      setProductos([...productos, { id: Date.now(), nombre, precio }]);
    }
    setNombre('');
    setPrecio('');
  };

  const editarProducto = (producto: Producto) => {
    setNombre(producto.nombre);
    setPrecio(producto.precio);
    setEditandoId(producto.id);
  };

  const eliminarProducto = (id: number) => {
    Alert.alert('Confirmar', '¿Eliminar producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => setProductos(productos.filter(p => p.id !== id)) }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={agregarProducto}>
        <Text style={styles.buttonText}>{editandoId !== null ? 'Actualizar' : 'Agregar'}</Text>
      </TouchableOpacity>
      <FlatList
        data={productos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productoItem}>
            <View>
              <Text style={styles.productoNombre}>{item.nombre}</Text>
              <Text>${item.precio}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => editarProducto(item)}>
                <Text style={styles.edit}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => eliminarProducto(item.id)}>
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
  button: { backgroundColor: '#28a745', borderRadius: 5, padding: 12, marginBottom: 16 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  productoItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  productoNombre: { fontWeight: 'bold', fontSize: 16 },
  actions: { flexDirection: 'row' },
  edit: { color: '#007bff', marginRight: 16 },
  delete: { color: '#dc3545' },
});