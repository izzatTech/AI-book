import React from 'react';
import Root from '@theme-original/Root';
import ChatBot from '@site/src/components/ChatBot/ChatBot';

export default function RootWrapper(props) {
  return (
    <>
      <Root {...props} />
      <ChatBot />
    </>
  );
}
