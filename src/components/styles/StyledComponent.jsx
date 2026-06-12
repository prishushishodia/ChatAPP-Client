import { Skeleton, keyframes, styled } from '@mui/material'
import { Link as LinkComponent } from "react-router-dom";
import {
  bgHover,
  bgInput,
  borderStrong,
  accent,
  accentDark,
  textPrimary,
  textSecondary,
} from '../../constants/colors'

const VisuallyHiddenInput = styled('input')({
  border: 0,
  clip: 'rect(0 0 0 0)',
  height: 1,
  margin: -1,
  overflow: 'hidden',
  padding: 0,
  position: 'absolute',
  whiteSpace: 'nowrap',
  width: 1,
})

const Link = styled(LinkComponent)`
  text-decoration: none;
  color: ${textPrimary};
  padding: 0;
  transition: background-color 0.2s ease;
  &:hover {
    background-color: ${bgHover};
  }
`;

const InputBox = styled("input")`
  width: 100%;
  height: 100%;
  border: 1px solid transparent;
  outline: none;
  padding: 0 3rem;
  border-radius: 1.5rem;
  font-family: inherit;
  font-size: 0.95rem;
  background-color: ${bgInput};
  color: ${textPrimary};
  transition: border-color 0.2s ease;
  &::placeholder {
    color: ${textSecondary};
  }
  &:focus {
    border-color: ${borderStrong};
  }
`;

const SearchField = styled("input")`
  padding: 0.9rem 1.75rem;
  width: 20vmax;
  border: 1px solid transparent;
  outline: none;
  border-radius: 1.5rem;
  background-color: ${bgInput};
  color: ${textPrimary};
  font-family: inherit;
  font-size: 1rem;
  &::placeholder {
    color: ${textSecondary};
  }
  &:focus {
    border-color: ${borderStrong};
  }
`;

const CurveButton = styled("button")`
  border-radius: 1.5rem;
  padding: 0.9rem 1.75rem;
  border: none;
  outline: none;
  cursor: pointer;
  background-color: ${accent};
  color: white;
  font-family: inherit;
  font-weight: 600;
  font-size: 1rem;
  transition: background-color 0.2s ease;
  &:hover {
    background-color: ${accentDark};
  }
`;

const bounceAnimation = keyframes`
0% { transform: scale(1); }
50% { transform: scale(1.5); }
100% { transform: scale(1); }
`;

const BouncingSkeleton = styled(Skeleton)(() => ({
  animation: `${bounceAnimation} 1s infinite`,
}));

export {
  Link,
  VisuallyHiddenInput,
  InputBox,
  CurveButton,
  SearchField,
  BouncingSkeleton
};
