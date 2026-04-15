import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Layout, Input, Select, Row, Col,
  Pagination, Spin, Alert, Typography,
  Empty, Button,
} from 'antd'
import { SearchOutlined, UserAddOutlined } from '@ant-design/icons'
import VehicleCard from '../components/VehicleCard'
import { fetchVehiclesPage, PAGE_SIZE } from '../api/vehicles'
import { useDebounce } from '../hooks/useDebounce'

const { Content } = Layout
const { Title, Text } = Typography

const SORT_OPTIONS = [
  { value: 'name_asc',   label: 'Name (A → Z)' },
  { value: 'name_desc',  label: 'Name (Z → A)' },
  { value: 'price_asc',  label: 'Price (Low → High)' },
  { value: 'price_desc', label: 'Price (High → Low)' },
]

export default function Dashboard() {
  const [search, setSearch] = useState('')
  const [sort, setSort]     = useState('name_asc')
  const [page, setPage]     = useState(1)

  const debouncedSearch = useDebounce(search, 400)

  const { data, isLoading, isFetching, isError, error } = useQuery({
    queryKey: ['vehicles', page, debouncedSearch, sort],
    queryFn: () => fetchVehiclesPage(page, debouncedSearch, sort),
    placeholderData: (prev) => prev,
  })

  const vehicles   = data?.items      ?? []
  const total      = data?.total      ?? 0
  const totalPages = data?.totalPages ?? 0

  const goToPage = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Content style={{ padding: '24px 16px', maxWidth: 1400, margin: '0 auto', width: '100%' }}>

      {/* Header row */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>Vehicle Listings</Title>
        </Col>
        <Col>
          <Link to="/register">
            <Button type="primary" icon={<UserAddOutlined />}>Sign Up</Button>
          </Link>
        </Col>
      </Row>

      {/* Toolbar */}
      <Row gutter={[12, 12]} align="middle" style={{ marginBottom: 20 }}>
        <Col xs={24} sm={15} md={17}>
          <Input
            size="large"
            placeholder="Search by make or model..."
            prefix={<SearchOutlined style={{ color: '#bbb' }} />}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            allowClear
          />
        </Col>
        <Col xs={24} sm={9} md={7}>
          <Select
            size="large"
            value={sort}
            onChange={setSort}
            style={{ width: '100%' }}
            options={SORT_OPTIONS}
          />
        </Col>
      </Row>

      {/* Meta */}
      {!isLoading && !isError && (
        <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
          Page {page} of {totalPages} — {total} vehicles
        </Text>
      )}

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <Spin size="large" tip="Loading vehicles..." />
        </div>
      )}

      {/* Error */}
      {isError && (
        <Alert
          type="error"
          showIcon
          message="Failed to load vehicles"
          description={error?.message || 'Something went wrong. Please try again.'}
        />
      )}

      {/* Empty */}
      {!isLoading && !isError && vehicles.length === 0 && (
        <Empty description="No vehicles match your search" style={{ padding: '60px 0' }} />
      )}

      {/* Grid */}
      {!isLoading && !isError && vehicles.length > 0 && (
        <Spin spinning={isFetching} size="large" tip="Loading...">
          <Row
            gutter={[16, 16]}
            style={{ opacity: isFetching ? 0.4 : 1, transition: 'opacity 0.2s' }}
          >
            {vehicles.map((vehicle) => (
              <Col key={vehicle.id} xs={24} sm={12} md={8} lg={6}>
                <VehicleCard vehicle={vehicle} />
              </Col>
            ))}
          </Row>
        </Spin>
      )}

      {/* Pagination */}
      {!isError && (
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={total}
            onChange={goToPage}
            showSizeChanger={false}
            showQuickJumper
            responsive
            disabled={isLoading || isFetching}
          />
        </div>
      )}

    </Content>
  )
}
