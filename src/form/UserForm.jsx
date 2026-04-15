import { useState } from 'react'
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Result,
  ConfigProvider,
  theme,
} from 'antd'
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  LockOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons'

const { Title, Text } = Typography

export default function UserForm() {
  const [form] = Form.useForm()
  const [submitted, setSubmitted] = useState(false)
  const [submittedValues, setSubmittedValues] = useState(null)

  const onFinish = (values) => {
    setSubmittedValues(values)
    setSubmitted(true)
  }

  const handleReset = () => {
    form.resetFields()
    setSubmitted(false)
    setSubmittedValues(null)
  }

  if (submitted) {
    return (
      <div style={styles.page}>
        <Card style={styles.card}>
          <Result
            icon={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
            status="success"
            title="Form Submitted Successfully"
            subTitle={`Welcome, ${submittedValues.fullName}! We've received your details.`}
            extra={
              <Button type="primary" onClick={handleReset}>
                Submit Another
              </Button>
            }
          />
        </Card>
      </div>
    )
  }

  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <div style={styles.page}>
        <Card style={styles.card}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <Title level={3} style={{ margin: 0 }}>
              Create Account
            </Title>
            <Text type="secondary">Fill in your details below</Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            requiredMark={false}
            size="large"
          >
            {/* Full Name */}
            <Form.Item
              name="fullName"
              label="Full Name"
              rules={[{ required: true, message: 'Full name is required' }]}
            >
              <Input prefix={<UserOutlined style={{ color: '#bbb' }} />} placeholder="John Doe" />
            </Form.Item>

            {/* Email */}
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Email is required' },
                { type: 'email', message: 'Enter a valid email address' },
              ]}
            >
              <Input prefix={<MailOutlined style={{ color: '#bbb' }} />} placeholder="john@example.com" />
            </Form.Item>

            {/* Phone */}
            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[
                { required: true, message: 'Phone number is required' },
                {
                  pattern: /^\+?[0-9\s\-().]{7,15}$/,
                  message: 'Enter a valid phone number',
                },
              ]}
            >
              <Input prefix={<PhoneOutlined style={{ color: '#bbb' }} />} placeholder="+1 234 567 8900" />
            </Form.Item>

            {/* Password */}
            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: 'Password is required' },
                { min: 6, message: 'Password must be at least 6 characters' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#bbb' }} />}
                placeholder="Min. 6 characters"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
              <Button type="primary" htmlType="submit" block>
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </ConfigProvider>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f0f2f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
  },
  card: {
    width: '100%',
    maxWidth: 480,
    borderRadius: 12,
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  },
}
