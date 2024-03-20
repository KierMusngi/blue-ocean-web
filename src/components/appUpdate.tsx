import { Flex, Space, Input, Button } from "antd";
import { SendOutlined } from "@ant-design/icons";

export const AppUpdate = () => {
    return (
        <div style={{
            height: '350px',
            width: '100%',
            backgroundImage: 'url("./ocean-update.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            marginTop: '25px',
            color: '#fff',
        }}>
            <Flex justify="center" align="center" style={{height: '100%'}}>
                <Space direction='vertical'>
                    <Flex justify="center" align="center" style={{height: '100%'}}>
                    <h1 style={{fontSize: 60}}>GET UPDATE</h1>
                    </Flex>
                    <Flex justify="center" align="center" style={{height: '100%'}}>
                    <p style={{fontSize: 20}}>Subscribe to our newsletter</p>
                    </Flex>
                    <Flex justify="center" align="center" style={{height: '100%'}}>
                        <Space.Compact style={{ width: '100%' }}>
                            <Input placeholder="Your email address ..."/>
                            <Button type="primary">
                                <SendOutlined />
                            </Button>
                        </Space.Compact>
                    </Flex>
                </Space>
                
            </Flex>
        </div>
    )
}
