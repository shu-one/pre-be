class Api::GoalsController < ApplicationController
  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found

  def index
    @goals = current_account.goals
    @goals = @goals.where(status: params[:status]) if params[:status].present?
    render json: @goals
  end

  def show
    @goal = current_account.goals.find_by(goal_no: params[:id])
    render json: @goal
  end

  def create
    # 該当アカウントの現在の最大 goal_no を取得し、+1 する
    max_goal_no = current_account.goals.maximum(:goal_no) || 0
    goal_no = max_goal_no + 1

    @goal = current_account.goals.build(goal_params.merge(goal_no: goal_no))

    if @goal.save
      render json: @goal, status: :created
    else
      render json: { errors: @goal.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    @goal = current_account.goals.find(params[:id])

    if @goal.update(goal_params)
      render json: @goal
    else
      render json: { errors: @goal.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def render_not_found
    render json: { error: 'Not Found' }, status: :not_found
  end

  def goal_params
    if params.key?(:goal)
      params.require(:goal).permit(:title, :description, :status)
    else
      params.permit(:title, :description, :status)
    end
  end
end
