import logoCourseTool from '../../assets/logoCourseTool.png';

import { NavbarContainer, NavbarContent, Logo } from './style';

function Navbar() {
    return (
        <NavbarContainer>
            <NavbarContent>
                <Logo
                    src={logoCourseTool}
                    alt="CourseTool"
                />
            </NavbarContent>
        </NavbarContainer>
    );
}

export default Navbar;