import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

export default function MobileStepperComponent(
    {
        variant,
        steps,
        position,
        activeStep,
        setActiveStep,
        sx,
    }
) {


    const theme = useTheme();


    const handleNext = () => {
        setActiveStep((prevActiveStep) => activeStep === 3?   0 : prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) =>  activeStep === 0?   5 : prevActiveStep - 1);
    };



    return (
        <MobileStepper
            variant={variant}
            steps={steps}
            position={position}
            activeStep={activeStep}
            sx={sx}
            nextButton={
                <Button size="small" onClick={handleNext} >

                    {theme.direction === 'rtl' ? (
                        <KeyboardArrowLeft />
                    ) : (
                        <KeyboardArrowRight />
                    )}
                </Button>
            }
            backButton={
                <Button size="small" onClick={handleBack} >
                    {theme.direction === 'rtl' ? (
                        <KeyboardArrowRight />
                    ) : (
                        <KeyboardArrowLeft />
                    )}

                </Button>
            }
        />
    );
}