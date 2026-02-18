import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [code, setCode] = useState<string | null>(null);

  if (!permission) {
    return <Text>Loading permission..</Text>;
  }

  if (!permission.granted) {
    return(
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    )
  }
  
  const handleBarCodeScanned = ({ type,data }: BarcodeScanningResult) => {
    if (type === 'ean13' || type === 'ean8') {
      setScanned(true)
      setCode(data)
    }
  }

  return (
    <View style={{flex: 1}}>
      <CameraView
      style={styles.camera}
      facing="back"
      barcodeScannerSettings={{
        barcodeTypes: ['ean13', 'ean8'],
      }}
      onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {code && (
        <View style={styles.resultBox}>
          <Text style={styles.text}>Barcode: </Text>
          <Text style={styles.text}>{code}</Text>
          <Button title="SCAN AGAIN" onPress={() => setScanned(false)} />
        </View>   
      )}
     </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  resultBox: {
    position: 'absolute',
    bottom: 60,
    alignSelf: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: '#fff'
  }
});
