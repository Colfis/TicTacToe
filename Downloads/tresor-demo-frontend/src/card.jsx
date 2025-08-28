import * as React from 'react';
import AspectRatio from '@mui/joy/AspectRatio';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import CardOverflow from '@mui/joy/CardOverflow';
import Typography from '@mui/joy/Typography';
import {CssVarsProvider} from '@mui/joy/styles';
import Box from '@mui/joy/Box';

export default function OverflowCard(props) {
    const {link, id, title} = props;

    return (
        <CssVarsProvider>
            <Box
                sx={{
                    display: 'flex',
                    height: '35vh',
                    alignItems: 'center',
                }}
            >
                <Card variant="outlined" sx={{width: 320}}>
                    <CardOverflow>
                        <AspectRatio ratio="0.9">
                            <img
                                src={props.link}
                                loading="lazy"
                                alt=""
                            />
                        </AspectRatio>
                    </CardOverflow>
                    <CardContent>
                        <Typography level="title-md">{props.title}</Typography>
                    </CardContent>
                </Card>
            </Box>
            </CssVarsProvider>
            ); };
