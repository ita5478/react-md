import { useState } from 'react';
import rehypeSanitize from 'rehype-sanitize';

import './App.css';
import MDEditor, { commands } from '@uiw/react-md-editor';

function App() {
  const [value, setValue] = useState('**Hello world!!!**');
  const [isEdit, setIsEdit] = useState(false);

  return (
    <>
      <h1>Vite + React</h1>
      <div className="card">
        {isEdit ? (
          <MDEditor
            preview="edit"
            value={value}
            onChange={(value) => {
              console.log(value);
              setValue(value);
            }}
            // hideToolbar={true}
            draggable={false}
            visibleDragbar={false}
            height={100}
            autoFocus={true}
            direction="rtl"
            commands={[
              commands.bold,
              commands.italic,
              commands.link,
              commands.quote,
              commands.code,
            ]}
            commandsFilter={(cmd) => {
              const shouldFilterCommand = [
                commands.codePreview,
                commands.codeEdit,
                commands.codeLive,
                commands.fullscreen,
              ].includes(cmd);
              if (shouldFilterCommand) return false;

              return cmd;
            }}
            overflow={false}
            textareaProps={{
              maxLength: 100,
            }}
            previewOptions={{
              rehypePlugins: [[rehypeSanitize]],
            }}
            onBlur={() => setIsEdit(false)}
          ></MDEditor>
        ) : (
          <div onClick={() => setIsEdit(true)}>
            <MDEditor.Markdown source={value} />
          </div>
        )}
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
