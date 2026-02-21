import { View, Text, Image } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";

type BlogProps = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export default function Home() {
  const [blogs, setBlogs] = useState<BlogProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBlog = async () => {
      try {
        const { data } = await axios.get("http://172.20.10.2:8000/api/blogs");
        setBlogs(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getBlog();
  }, []);

  return (
    <View>
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        blogs.map((blog) => (
          <View key={blog.id}>
            <Image
              source={{
                uri: `http://172.20.10.2:8000/storage/${blog.image}`,
              }}
              style={{
                height: 60,
              }}
            />
            <Text>{blog.title}</Text>
          </View>
        ))
      )}
    </View>
  );
}
