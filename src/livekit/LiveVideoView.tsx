import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTracks, VideoTrack } from '@livekit/react-native';
import { Track } from 'livekit-client';

export default function BattleVideoLayout() {
  const tracks = useTracks([Track.Source.Camera]);

  return (
    <View style={styles.container}>
      {tracks.map((trackRef) => (
        <VideoTrack
          key={trackRef.publication.trackSid}
          style={styles.video}
          trackRef={trackRef}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: 'black' },
  video: { flex: 1, margin: 2 },
});
