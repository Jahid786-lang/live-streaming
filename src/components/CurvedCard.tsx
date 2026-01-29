import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

interface Props {
  children: ReactNode;
}

const CurvedCard: React.FC<Props> = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 80,
    padding: 24,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '55%',
  },
});

export default CurvedCard;
