import styled from 'styled-components'
import { device } from '../../device'

export const Wrapper = styled.div`
  position: relative;
  margin: 0 20px 24px;

  @media ${device.tablet} {
    margin: 0 32px 32px;
  }

  @media ${device.laptop} {
    max-width: 640px;
    margin: 0 auto 32px;
  }

  @media ${device.laptopM} {
    max-width: 760px;
  }

  @media ${device.desktop} {
    max-width: 1300px;
    margin: 0 auto 48px;
  }
`;

export const Track = styled.div`
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  border-radius: 10px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Slide = styled.div`
  flex: 0 0 100%;
  scroll-snap-align: start;
  aspect-ratio: 16 / 9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const Placeholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: #FEF5D0;
  border: 2px dashed rgba(27, 98, 112, 0.35);
  border-radius: 10px;
  box-sizing: border-box;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.darkPrimary};
  opacity: 0.7;

  @media ${device.desktop} {
    font-size: 28px;
  }
`;

export const NavButton = styled.button`
  position: absolute;
  top: calc(50% - 14px);
  ${({ $side }) => ($side === 'left' ? 'left: 8px;' : 'right: 8px;')}
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  color: ${({ theme }) => theme.colors.primary};
  font-size: 20px;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.white};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  @media ${device.desktop} {
    width: 64px;
    height: 64px;
    font-size: 36px;
  }
`;

export const Dots = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
`;

export const Dot = styled.button`
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'rgba(173, 66, 38, 0.3)')};
  transition: background-color 0.2s ease;

  @media ${device.desktop} {
    width: 18px;
    height: 18px;
  }
`;
