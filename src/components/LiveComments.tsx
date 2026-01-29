import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';

export const LiveComments = ({ comments }: any) => (
  <View style={styles.container}>
    <FlatList
      data={comments}
      inverted
      renderItem={({ item }) => (
        <Text style={styles.text}>
          {item.user}: {item.message}
        </Text>
      )}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    left: 10,
    width: '70%',
  },
  text: {
    color: '#fff',
    marginVertical: 2,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 6,
    borderRadius: 8,
  },
});
