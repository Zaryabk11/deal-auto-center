import { Card, Tag, Typography } from 'antd'
import { CarOutlined, DollarOutlined, CalendarOutlined } from '@ant-design/icons'

const { Text, Title } = Typography

export default function VehicleCard({ vehicle }) {
  const { name, make, price, image, year } = vehicle

  return (
    <Card
      hoverable
      cover={
        <div style={{ overflow: 'hidden', height: 180 }}>
          <img
            alt={name}
            src={image}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80'
            }}
          />
        </div>
      }
      styles={{
        body: { padding: '12px 16px' },
      }}
    >
      <Tag color="blue" style={{ marginBottom: 8 }}>
        <CarOutlined /> {make}
      </Tag>

      <Title
        level={5}
        style={{ margin: '4px 0 8px', fontSize: 15, lineHeight: '1.3' }}
        ellipsis={{ rows: 1, tooltip: name }}
      >
        {name}
      </Title>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text strong style={{ color: '#1677ff', fontSize: 16 }}>
          <DollarOutlined /> {price.toLocaleString()}
        </Text>
        <Text type="secondary" style={{ fontSize: 13 }}>
          <CalendarOutlined /> {year}
        </Text>
      </div>
    </Card>
  )
}
