[//]: # (Competition-specific dates and URLs in double braces are filled in by the quick-start page.)

Getting started

# Build and submit your first ByteFight bot

Follow this path from a fresh machine to a submitted bot.

## Start-to-submit workflow

1. **Create an account and team**

   Sign up/Login at [bytefight.org/signup](https://bytefight.org/signup), then [create a team]({{join_team_url}}). You need a team before you can submit a bot even though the competition is solo.

2. **Install Python**

    Install Python 3.12 from [here](https://www.python.org/downloads/release/python-31210/) by scrolling down on that page and clicking on the link corresponding to your operating system. Make sure to check the box that says "Add Python to PATH" during installation.

3. **Download the player files and client**

   Download player_files.zip and the client build for your operating system. The player_files bundle includes the sample bot, game code, and local docs. You can download them through the [resources page]({{resources-url}}).

4. **Setup the Client**

    This would require you to have Python.

    **For Mac users, the Client may not work without a virtual environment.** Windows and Linux users can also optionally use virtual environments.

    For your virtual environment manager: venv comes standard with python, but you may feel free to install and use other managers such as virtualenv or conda if you want.

    For Mac/UNIX when using venv
    `python3 -m venv .venv` and then `source .venv/bin/activate`

    For Windows
    `py -m venv .venv` and then `.venv\Scripts\activate`

    Now you have two options, either to run the game - via our GUI client or via terminal.

    **GUI Client**

    Download the relevant GUI client for your OS from the [resources page]({{resources-url}}).

    Note for MacBook Users: to open the client, you will need to bypass security. 
    
    Type this in your terminal.

    `xattr -dr com.apple.quarantine 'Bytefight App.app'`

    Or if you put it in the Applications folder

    `xattr -dr com.apple.quarantine '/Applications/Bytefight App.app'`

    Here you need to follow the setup instruction. The gist of which is to enter the python location (python can be used but if that doesn't work, you may need to create a virtual environment and find the python location using the below method)
    
    **Windows venv**

    ```
    <creation-directory>\<venv>\Scripts\python.exe
    <creation-directory>\<venv>\Scripts\python.exe
    ```

    **MAC/Linux venv**

    ```
    <creation-directory>/<venv>/bin/python
    <creation-directory>/<venv>/bin/python
    ```

    **Windows conda**

    ```
    C:\Users\<User>\miniconda3\envs\<venv>\python.exe
    C:\Users\<User>\anaconda3\envs\<venv>\python.exe
    ```

    **MAC/Linux conda**

    ```
    /Users/<user>/miniconda3/envs/<venv>/bin/python
    /Users/<user>/anaconda3/envs/<venv>/bin/python
    /opt/miniconda3/envs/<venv>/bin/python
    ```

    Next to import the bots you can either use the Import Bots button in the Game Runner tab and then select your agent file or you can go to the Config tab and set the bots directory. This should be the directory that will contain the several agents as python files or as folders if you are using multiple folders.

4. **Start from the sample bot**

   Copy the sample player into your own workspace. Your bot should implement init and play, then return an `Action` each turn which has moves and an optional defuse.

5. **Test locally**

   Open the client, load your bot, and run local games against yourself, sample bots, or other bots you have written.

6. **Submit a zip**

   Zip the files your bot needs, upload the zip on the [submissions page]({{submissions-url}}), and keep the validated bot selected as your current submission.

## Check your Python install

After installing Python, open a terminal and make sure one of these commands works before moving on to the client.

```shell
python --version
python -m pip install --upgrade pip

# Windows launcher alternative
py --version
py -m pip install --upgrade pip
```

## Ready to compete?

- [Go to create a team]({{join_team_url}})
- [Open resources]({{resources-url}})
- [Go to submissions]({{submissions-url}})
