import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { LiveKitRoom } from "@livekit/react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { RootStackParamList } from "../navigation/AppNavigator";
import { getLiveKitToken } from "../livekit/livekitClient";
import { requestCameraAndMic } from "../livekit/permissions";
import BattleVideoLayout from "../livekit/LiveVideoView";
import { socket } from "@/sockets/socket";
import { setupLiveKit } from "@/livekit/setupLiveKit";
import { storage } from "@/store/auth.storage";
import FloatingHearts from "@/components/FloatingHearts";

type Props = {
  route: RouteProp<RootStackParamList, "BattleRoom">;
};

export default function BattleRoomScreen({ route }: Props) {
  const { battleId, role } = route.params;
  setupLiveKit();
  const user = storage.getString("user");
  const userData = JSON.parse(user as string);
  const [token, setToken] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [viewers, setViewers] = useState(0);
  const [likesA, setLikesA] = useState(0);
  const [likesB, setLikesB] = useState(0);
  const [heartTrigger, setHeartTrigger] = useState(0);
  const [giftTrigger, setGiftTrigger] = useState(0);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    const init = async () => {
      const ok = await requestCameraAndMic();
      if (!ok) return;

      const res = (await getLiveKitToken(battleId)) as any;
      setToken(res.data.token);
      setUrl(res.data.url);

      socket.emit("joinBattle", { battleId });
      socket.on("viewerUpdate", (data) => {
        setViewers(data.viewers);
      });

      socket.on("scoreUpdate", (data) => {
        setLikesA(data.likesA);
        setLikesB(data.likesB);
        setHeartTrigger(Date.now());
      });

      socket.on("newComment", (data) => {
        setComments((prev) => [data, ...prev]);
      });
    };

    init();

    return () => {
      socket.emit("removeBattle", { battleId });
    };
  }, [route.params]);

  if (!token || !url) return <ActivityIndicator size="large" />;

  const sendComment = () => {
    if (!commentText.trim()) return;
    socket.emit("comment", {
      battleId,
      userId: userData._id,
      message: commentText,
    });
    setCommentText("");
  };

  // setTimeout(()=>{
  //   setHeartTrigger(0);
  // }, 2000);
  return (
    <LiveKitRoom
      serverUrl={url}
      token={token}
      connect
      audio
      video={role === "writer"}
      // enableAudioTracks
      // enableVideoTracks={role === "writer"}
    >
      {/* <RoomAudioRenderer /> */}

      <View style={{ flex: 1 }}>
        <BattleVideoLayout />

        {/* Viewer Count */}
        <View style={styles.topBar}>
          <Text style={styles.viewerText}>👁 {viewers}</Text>
        </View>

        {/* Like Count */}
        <View style={styles.likeCountBox}>
          <Text style={styles.likeCount}>❤️ {likesA + likesB}</Text>
        </View>

        {/* Floating Hearts */}
        {/* {heartTrigger.length !== 0 && heartTrigger?.map((h, i) => (
        ))} */}
        <FloatingHearts trigger={giftTrigger} item={"🎁"} bottomHight={180} />
        <FloatingHearts trigger={heartTrigger} zIndex={1} />

        {/* Comments */}
        <View style={styles.commentList}>
          {comments.slice(0, 6).map((c, i) => (
            <Text key={i} style={styles.commentText}>
              {c.userId}: {c.message}
            </Text>
          ))}
        </View>

        {/* Comment Input */}
        <View style={styles.commentBox}>
          <TextInput
            value={commentText}
            onChangeText={setCommentText}
            placeholder="Add a comment..."
            placeholderTextColor="#ccc"
            style={styles.input}
            // onSubmitEditing={sendComment}
          />
        <TouchableOpacity
          style={[styles.likeBtn]}
          // onPress={() => socket.emit("like", { battleId, writer: "A" })}
          onPress={sendComment}
        >
          {/* <Text style={{ fontSize: 20 }}>Send</Text> */}
          <MaterialCommunityIcons name="send-variant" size={35} color="black" />
        </TouchableOpacity>
        </View>
        {/* Like Button */}
        <View style={styles.likeBtn}>
          <TouchableOpacity
            // style={[styles.likeBtn, { bottom: 140 }]}
            onPress={() => setGiftTrigger(Date.now())}
            // onPress={sendComment}
          >
            <Text style={{ fontSize: 40 }}>🎁</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{zIndex: 1}}
            onPress={() => socket.emit("like", { battleId, writer: "A" })}
            // onPress={sendComment}
          >
            <Text style={{ fontSize: 40 }}>❤️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LiveKitRoom>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: "absolute",
    top: 40,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 10,
  },
  viewerText: { color: "#fff", fontWeight: "700" },

  likeCountBox: {
    position: "absolute",
    top: 40,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 10,
  },
  likeCount: { color: "#fff", fontWeight: "700" },

  likeBtn: {
    position: "absolute",
    bottom: '10%',
    right: 20,
    gap: 10
  },
likeBox: {
  
},
  commentList: {
    position: "absolute",
    bottom: 140,
    left: 10,
    width: "70%",
  },
  commentText: {
    color: "#fff",
    marginBottom: 4,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 8,
  },

  commentBox: {
    position: "absolute",
    bottom: 30,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    width: "90%",
    // alignItems: "center",
    // justifyContent: "space-between",
    alignSelf: "center",
    flexDirection: "row",
  },
  input: {
    color: "#000",
    height: 40,
  },
});
