import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material'
import { useId } from 'react'


export default function ConfirmDialog({
    open,
    title,
    content,
    onClose,
    onConfirm,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    color = 'primary',
}) {

    const uid = useId()
    const titleId = `confirm-title-${uid}`
    const descId = `confirm-desc-${uid}`

    const handleCancel = () => onClose(false)
    const handleConfirm = () => {
        onConfirm?.()
        onClose(true)
    }

    return (
        <Dialog
            open={open}
            onClose={handleCancel}
            aria-labelledby={titleId}
            aria-describedby={descId}

            keepMounted

            fullWidth
            maxWidth="xs"
        >
            <DialogTitle id={titleId}>{title}</DialogTitle>

            <DialogContent>
                <DialogContentText id={descId}>
                    {content}
                </DialogContentText>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleCancel}>
                    {cancelText}
                </Button>
                <Button
                    color={color}
                    variant="contained"

                    autoFocus
                    onClick={handleConfirm}
                >
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
