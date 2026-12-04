import styled from 'styled-components';

export const NavbarContainer = styled.nav`
    width: 100%;
    height: 80px;

    background-color: ${({ theme }) => theme.cores.navbar};
    border-bottom: 1px solid ${({ theme }) => theme.cores.borda};

    display: flex;
    align-items: center;
`;

export const NavbarContent = styled.div`
    width: 100%;
    max-width: 1100px;
    height: 100%;

    margin: 0 auto;
    padding: 0 24px;

    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const Logo = styled.img`
    width: 180px;
    max-height: 60px;

    object-fit: contain;
    object-position: left center;

    @media (max-width: 600px) {
        width: 150px;
    }
`;