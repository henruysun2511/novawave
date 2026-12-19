import { AudioOutlined, BookOutlined, CoffeeOutlined, HomeOutlined, InfoCircleOutlined, PlayCircleOutlined, ShoppingCartOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import { Menu, MenuProps } from "antd";
import { useRouter } from "next/navigation";

type MenuItem = Required<MenuProps>['items'][number];

export default function MenuBar() {
    const items: MenuItem[] = [
        { key: '/home', icon: <HomeOutlined />, label: <span className="text-lg font-semibold">Trang chủ</span> },
        { key: '/playlist', icon: <PlayCircleOutlined />, label: <span className="text-lg font-semibold">Playlist mới nhất</span> },
        { key: '/genre', icon: <AudioOutlined />, label: <span className="text-lg font-semibold">Khám phá thể loại</span> },
        { key: '/artist', icon: <UserOutlined />, label: <span className="text-lg font-semibold">Nghệ sĩ</span> },
        { key: '/album', icon: <CoffeeOutlined />, label: <span className="text-lg font-semibold">Album thịnh hành</span> },
        { key: '/room', icon: <TeamOutlined />, label: <span className="text-lg font-semibold">Phòng nghe nhạc chung</span> },
        { key: '/news', icon: <BookOutlined />, label: <span className="text-lg font-semibold">Tin tức</span> },
        { key: '/product', icon: <ShoppingCartOutlined />, label: <span className="text-lg font-semibold">Mua bán</span> },
        { key: '/', icon: <InfoCircleOutlined />, label: <span className="text-lg font-semibold">Giới thiệu NovaWave</span> },
    ];

    const router = useRouter();
    const onClick: MenuProps['onClick'] = (e) => {
        router.push(e.key);
    };

    return (
        <>
            <Menu
                defaultSelectedKeys={['/home']}
                mode="inline"
                theme="dark"
                items={items}
                onClick={onClick}
                className='bg-transparent'
                inlineIndent={12}
            />
        </>
    )
}