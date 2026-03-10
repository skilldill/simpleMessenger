import { FormSendMessage } from '../../components/FormSendMessage/FormSendMessage';
import { SearchForm } from '../../components/SearchForm/SearchForm';
import styles from './ChatScreen.module.css';

export const ChatScreen = () => {
    return (
        <div className={styles.chatScreen}>
            <div className={styles.chatContainer}>
                <div className={styles.chatContainerLeft}>
                    <SearchForm />
                    <div style={{ background: 'yellow' }}></div>
                </div>
                <div className={styles.chatContainerRight}>
                    <div style={{ background: 'orange' }}></div>
                    <FormSendMessage />
                </div>
            </div>
        </div>
    )
}