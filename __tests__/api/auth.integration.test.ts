import axios from 'axios';
import { describe, it, expect, beforeAll, afterAll, jest } from '@jest/globals';

const BASE_URL = process.env.API_URL || 'http://192.168.1.13:8080/api/v1';

describe('testing /login', () => {
    async function signIn(email: string, password: string) {
      const url = `${BASE_URL.replace(/\/$/, '')}/users/login`;
      const res = await axios.post(url, { email, password }, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 15000,
      });
      return res.data;
    }
  
    describe('Auth API Integration', () => {
      it('should return token and expires_in for valid credentials', async () => {
        jest.setTimeout(20000);
  
        const res = await signIn(
          'youcef29082003@gmail.com',
          'Youcef01@'
        );
  
        expect(res).toHaveProperty('token');
        expect(typeof res.token).toBe('string');
  
        const expires = res.expires_in ?? res['expire-in'];
        expect(expires).toBeDefined();
        expect(typeof expires).toBe('number');
      });
  
      it('should return 401 and error payload for invalid credentials', async () => {
        jest.setTimeout(20000);
  
        try {
          await signIn('xxxx@gmail.com', 'Youcef01@');
          expect(true).toBe(false); // لو ما صار خطأ، الاختبار يفشل
        } catch (err: any) {
          const status = err?.response?.status;
          const data = err?.response?.data ?? {};
  
          expect(status).toBe(401);
          expect(data).toHaveProperty('message', 'Invalid credentials');
          expect(data).toHaveProperty('path', '/api/v1/users/login');
          expect(data).toHaveProperty('timestamp');
          expect(typeof data.timestamp).toBe('string');
          expect(data).toHaveProperty('errorCode', '401 UNAUTHORIZED');
        }
      });
    });
  });
  
  describe('testing /register', () => {
    async function signUp(email: string, password: string, firstName: string, lastName: string) {
      const url = `${BASE_URL.replace(/\/$/, '')}/users/register`;
      const res = await axios.post(
        url,
        { email, password, firstName, lastName },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 15000,
        }
      );
      return res.data;
    }

    it('should return 409 and error payload when email already registered', async () => {
      jest.setTimeout(20000);

      try {
        await signUp('youcef29082003@gmail.com', 'Youcef01@', 'Youcef', 'Degachi');
        expect(true).toBe(false);
      } catch (err: any) {
        const status = err?.response?.status;
        const data = err?.response?.data ?? {};

        expect(status).toBe(409);
        expect(data).toHaveProperty('message', 'Email already registered');
        expect(data).toHaveProperty('path', '/api/v1/users/register');
        expect(data).toHaveProperty('timestamp');
        expect(typeof data.timestamp).toBe('string');
        expect(data).toHaveProperty('errorCode', '409 CONFLICT');
      }
    });

    it('should return 200 and success payload when creating a new user', async () => {
      jest.setTimeout(20000);

      const uniqueEmail = `testuser+${Date.now()}@example.com`;
      const res = await signUp(uniqueEmail, 'Youcef01@', 'xxx', 'xxx');

      expect(res).toHaveProperty('message', 'User registered successfully');
      expect(res).toHaveProperty('user_id');
      expect(typeof res.user_id).toBe('number');
    });
  });
  