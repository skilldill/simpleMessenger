import { Button, TextArea } from "@radix-ui/themes"
import styles from './FormSendMessage.module.css';
import type { SubmitEventHandler } from "react";

export const FormSendMessage = () => {
    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) =>  {
        event.preventDefault();
    }

    return (
        <form className={styles.formSendMessage} onSubmit={handleSubmit}>
            <TextArea placeholder="Введите сообщение…" size="3" />
            {/* Добавить иконку для отправки */}
            <Button size="4">Отправить</Button>
        </form>
    )
}