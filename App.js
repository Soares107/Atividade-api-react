import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';

export default function App() {

  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(true);

  const cidades = [
    {
      cidade: 'Recife',
      timezone: 'America/Recife',
    },
    {
      cidade: 'São Paulo',
      timezone: 'America/Sao_Paulo',
    },
    {
      cidade: 'Rio de Janeiro',
      timezone: 'America/Sao_Paulo',
    },
    {
      cidade: 'Brasília',
      timezone: 'America/Sao_Paulo',
    },
    {
      cidade: 'Salvador',
      timezone: 'America/Bahia',
    },
    {
      cidade: 'Fortaleza',
      timezone: 'America/Fortaleza',
    },
    {
      cidade: 'Manaus',
      timezone: 'America/Manaus',
    },
    {
      cidade: 'Belém',
      timezone: 'America/Belem',
    },
    {
      cidade: 'Curitiba',
      timezone: 'America/Sao_Paulo',
    },
    {
      cidade: 'Porto Alegre',
      timezone: 'America/Sao_Paulo',
    },
    {
      cidade: 'Campo Grande',
      timezone: 'America/Campo_Grande',
    },
    {
      cidade: 'Cuiabá',
      timezone: 'America/Cuiaba',
    },
    {
      cidade: 'Boa Vista',
      timezone: 'America/Boa_Vista',
    },
    {
      cidade: 'Rio Branco',
      timezone: 'America/Rio_Branco',
    },
    {
      cidade: 'Macapá',
      timezone: 'America/Belem',
    },
    {
      cidade: 'Palmas',
      timezone: 'America/Araguaina',
    },
  ];

  async function buscarHorarios() {

    try {

      const novosDados = cidades.map((item) => {

        const data = new Date();

        const horario = data.toLocaleTimeString('pt-BR', {
          timeZone: item.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        return {
          cidade: item.cidade,
          horario,
          timezone: item.timezone,
        };

      });

      setHorarios(novosDados);

    } catch (erro) {

      console.log(erro);

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {

    buscarHorarios();

    const intervalo = setInterval(() => {
      buscarHorarios();
    }, 1000);

    return () => clearInterval(intervalo);

  }, []);

  if (loading) {

    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00FF99" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Horários do Brasil
      </Text>

      <FlatList
        data={horarios}
        keyExtractor={(item) => item.cidade}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.cidade}>
              {item.cidade}
            </Text>

            <Text style={styles.horario}>
              {item.horario}
            </Text>

            <Text style={styles.timezone}>
              {item.timezone}
            </Text>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    color: '#fff',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },

  cidade: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  horario: {
    color: '#00FF99',
    fontSize: 32,
    marginTop: 10,
    fontWeight: 'bold',
  },

  timezone: {
    color: '#aaa',
    marginTop: 5,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

});