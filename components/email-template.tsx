import * as React from 'react';
import { Html, Body, Container, Heading, Text, Hr } from '@react-email/components';

interface ContactEmailProps { name: string; email: string; message: string; }

export const ContactEmail = ({ name, email, message }: ContactEmailProps) => (
  <Html>
    <Body style={{ backgroundColor: '#000', color: '#fff', fontFamily: 'sans-serif' }}>
      <Container style={{ padding: '20px', border: '1px solid #333' }}>
        <Heading style={{ color: '#a855f7' }}>New Signal from {name}</Heading>
        <Text>Email: {email}</Text>
        <Hr style={{ borderColor: '#333' }} />
        <Text style={{ fontSize: '16px' }}>{message}</Text>
      </Container>
    </Body>
  </Html>
);
export default ContactEmail;