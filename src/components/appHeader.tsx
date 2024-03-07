import React from 'react'
import { Header } from 'antd/es/layout/layout';
import { Menu } from 'antd';

export const AppHeader = () => {
    const items = [
        {
          key: 'home',
          label: 'Blue Ocean Garments and Safety Supply Inc',
        },
        {
          key: 'gallery',
          label: 'Gallery',
        },
        {
          key: 'about-us',
          label: 'About Us',
        },
    ];

    return (
        <>
            <Header
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    background: '#ffff',
                }}
            >
                <Menu
                    mode="horizontal"
                    defaultSelectedKeys={['2']}
                    items={items}
                    style={{ flex: 1, minWidth: 0 }}
                />
            </Header>
        </>
    )
}
