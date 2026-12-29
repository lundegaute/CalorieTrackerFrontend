import { createTheme } from '@mui/material/styles';
import { AppTheme } from './themes';

export function createMuiTheme({ mode, colors }: AppTheme) {
    return createTheme({
        components: {
            MuiPopover: {
                defaultProps: {
                    disableScrollLock: true,
                },
            },
        },
        palette: {
          mode,
          primary: { main: colors.accent},
          background: { default: colors.bgFrom, paper: colors.bgVia },
          text: { primary: colors.text },
          divider: colors.cardBorder,
        },
    });
}
